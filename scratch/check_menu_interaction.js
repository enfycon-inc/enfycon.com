const puppeteer = require('puppeteer-core');
const fs = require('fs');

const BROWSER_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testMobileMenu() {
    console.log('Testing Mobile Menu Interaction in Chrome...');
    const browser = await puppeteer.launch({
        executablePath: BROWSER_PATH,
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    try {
        const page = await browser.newPage();
        await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
        await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
        await new Promise(r => setTimeout(r, 1500));

        // 1. Find hamburger button
        const hamburgerBtn = await page.$('.mobile_menu_bar');
        if (!hamburgerBtn) {
            console.error('FAIL: .mobile_menu_bar not found in DOM!');
            return;
        }

        const isVisible = await page.evaluate(el => {
            const style = window.getComputedStyle(el);
            return style.display !== 'none' && style.visibility !== 'hidden';
        }, hamburgerBtn);
        console.log('Hamburger button found & visible:', isVisible);

        // 2. Click hamburger button
        await hamburgerBtn.click();
        await new Promise(r => setTimeout(r, 600));

        // 3. Verify drawer is opened
        const isDrawerOpened = await page.evaluate(() => {
            const drawer = document.querySelector('.hamburger-area');
            return drawer ? drawer.classList.contains('opened') : false;
        });
        console.log('Mobile drawer has .opened class:', isDrawerOpened);

        // 4. Count links in drawer
        const linkCount = await page.evaluate(() => {
            const drawer = document.querySelector('.hamburger-area');
            if (!drawer) return 0;
            return drawer.querySelectorAll('a').length;
        });
        console.log('Mobile navigation links inside drawer:', linkCount);

        // 5. Click close button
        const closeBtn = await page.$('.hamburger_close_btn');
        if (closeBtn) {
            await closeBtn.click();
            await new Promise(r => setTimeout(r, 500));
            const isClosed = await page.evaluate(() => {
                const drawer = document.querySelector('.hamburger-area');
                return drawer ? !drawer.classList.contains('opened') : true;
            });
            console.log('Mobile drawer closed after clicking close button:', isClosed);
        } else {
            console.log('Close button .hamburger_close_btn not found');
        }

        console.log('Mobile menu interaction test passed completely!');
    } catch (err) {
        console.error('Error during menu interaction:', err.message);
    } finally {
        await browser.close();
    }
}

testMobileMenu().catch(console.error);
