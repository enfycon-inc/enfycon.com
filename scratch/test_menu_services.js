const puppeteer = require('puppeteer-core');
const BROWSER_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testServicesMenu() {
    const browser = await puppeteer.launch({
        executablePath: BROWSER_PATH,
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.goto('http://localhost:3000/services', { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1000));

    // Find hamburger
    const hamburgerBtn = await page.$('.mobile_menu_bar');
    console.log('Hamburger button exists on /services:', !!hamburgerBtn);

    const isVisible = await page.evaluate(el => {
        const cs = window.getComputedStyle(el);
        return cs.display !== 'none' && cs.visibility !== 'hidden';
    }, hamburgerBtn);
    console.log('Hamburger is visible on /services:', isVisible);

    await hamburgerBtn.click();
    await new Promise(r => setTimeout(r, 500));

    const drawerOpened = await page.evaluate(() => {
        const d = document.querySelector('.hamburger-area');
        return d ? d.classList.contains('opened') : false;
    });
    console.log('Drawer opened successfully on /services:', drawerOpened);

    // Check submenu toggle in mobile menu
    const submenuCheck = await page.evaluate(() => {
        const items = document.querySelectorAll('.mean-bar .mean-expand, .hamburger-area .mean-expand, .hamburger_menu a');
        return { count: items.length };
    });
    console.log('Mobile menu items inside drawer:', submenuCheck);

    await browser.close();
}

testServicesMenu().catch(console.error);
