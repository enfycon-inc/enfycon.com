const http = require('http');

const BASE_URL = 'http://localhost:3000';

const routes = [
    '/',
    '/about',
    '/services',
    '/products',
    '/career',
    '/blogs',
    '/contact-us',
    '/products/enfysync',
    '/products/ivaak-ai',
    '/products/truefix-ai',
    '/team',
    '/publications',
    '/privacy-policy',
    '/terms-and-conditions',
    '/cookie-policy'
];

function fetchRoute(path) {
    return new Promise((resolve) => {
        http.get(`${BASE_URL}${path}`, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                resolve({ path, statusCode: res.statusCode, body: data });
            });
        }).on('error', (err) => {
            resolve({ path, statusCode: 'ERR', error: err.message });
        });
    });
}

async function runAudit() {
    console.log('--- 1. Testing Route Accessibility ---');
    const results = [];
    for (const route of routes) {
        const res = await fetchRoute(route);
        console.log(`[${res.statusCode}] ${route}`);
        results.push(res);
    }

    console.log('\n--- 2. Checking Safeguards on Hidden Elements ---');
    const home = await fetchRoute('/');
    
    // Check if Industries is hidden from navbar
    const hasIndustriesNav = home.body.includes('href="/industries"');
    console.log(`Industries in Navbar: ${hasIndustriesNav ? 'PRESENT (FAIL)' : 'HIDDEN (PASS)'}`);

    // Check if GCC Solutions is hidden from navbar
    const hasGccNav = home.body.includes('href="/global-capability-center"');
    console.log(`GCC Solutions in Navbar: ${hasGccNav ? 'PRESENT (FAIL)' : 'HIDDEN (PASS)'}`);

    // Check if hidden products are excluded from homepage products
    const hiddenProductKeys = ['lexgenie-ai', 'icognito-ai', 'idental-ai', 'enfypay', 'enfymax', 'enfystream'];
    const activeProductKeys = ['enfysync', 'ivaak', 'truefix'];

    const productsPage = await fetchRoute('/products');
    let hiddenInProductsPage = 0;
    for (const hp of hiddenProductKeys) {
        if (productsPage.body.includes(`/products/${hp}`)) {
            hiddenInProductsPage++;
        }
    }
    console.log(`Hidden Products on /products: ${hiddenInProductsPage === 0 ? 'ALL 6 HIDDEN (PASS)' : `${hiddenInProductsPage} VISIBLE (FAIL)`}`);

    // Check GCC direct route behavior
    const gccRoute = await fetchRoute('/global-capability-center');
    console.log(`GCC Route (/global-capability-center) Status: ${gccRoute.statusCode} (${gccRoute.statusCode === 404 ? 'PASS - Safely returns 404' : 'ACCESSIBLE'})`);

    // Check Platforms & Products title removed from Products Mega Menu
    const hasPlatformsTitle = home.body.includes('PLATFORMS &amp; PRODUCTS') || home.body.includes('Platforms &amp; Products') || home.body.includes('Platforms & Products');
    console.log(`Platforms & Products title in mega menu: ${hasPlatformsTitle ? 'PRESENT' : 'REMOVED (PASS)'}`);

    console.log('\n--- Summary Report Generated Successfully ---');
}

runAudit();
