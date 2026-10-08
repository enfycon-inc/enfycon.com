const puppeteer = require('puppeteer-core');
const BROWSER_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testWithIntroBypass() {
    const browser = await puppeteer.launch({
        executablePath: BROWSER_PATH,
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    
    // Set sessionStorage before navigating or wait 4500ms
    await page.evaluateOnNewDocument(() => {
        sessionStorage.setItem('enfycon_intro_shown_v2', 'true');
    });

    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1000));

    const hamburgerInfo = await page.evaluate(() => {
        const btn = document.querySelector('.mobile_menu_bar');
        if (!btn) return { found: false };
        const cs = window.getComputedStyle(btn);
        return {
            found: true,
            display: cs.display,
            visibility: cs.visibility,
            opacity: cs.opacity
        };
    });

    console.log('With Intro Bypassed, Hamburger Button:', hamburgerInfo);

    // Now test clicking it
    const hamburgerBtn = await page.$('.mobile_menu_bar');
    await hamburgerBtn.click();
    await new Promise(r => setTimeout(r, 600));

    const drawerState = await page.evaluate(() => {
        const drawer = document.querySelector('.hamburger-area');
        return {
            drawerFound: !!drawer,
            isOpened: drawer ? drawer.classList.contains('opened') : false,
            linkCount: drawer ? drawer.querySelectorAll('a').length : 0
        };
    });

    console.log('Drawer State After Click:', drawerState);

    await browser.close();
}

testWithIntroBypass().catch(console.error);
