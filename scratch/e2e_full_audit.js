const puppeteer = require('puppeteer-core');
const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:3000';
const BROWSER_PATH = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
    ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const TEST_ROUTES = [
    '/',
    '/about',
    '/services',
    '/services/ai-allied-services',
    '/industries',
    '/industries/banking-financial-services',
    '/products',
    '/products/icognito-ai',
    '/global-capability-center',
    '/career',
    '/career/JPC-1699',
    '/blogs',
    '/contact-us',
    '/cookie-policy',
    '/privacy-policy',
    '/terms-and-conditions',
    '/our-culture',
    '/philosophy',
    '/csr',
    '/team',
    '/media-kit',
    '/site-map',
    '/tools',
    '/tools/resume-analyzer'
];

const MOBILE_VIEWPORTS = [
    { name: 'Mobile-Small (iPhone SE)', width: 375, height: 667 },
    { name: 'Mobile-Standard (iPhone 14)', width: 390, height: 844 },
    { name: 'Mobile-Android (Galaxy/Pixel)', width: 412, height: 915 },
    { name: 'Tablet (iPad Mini)', width: 768, height: 1024 }
];

async function runAudit() {
    console.log('=====================================================');
    console.log('   ENFYCON FULL-STACK FRONT-TO-END & MOBILE AUDIT    ');
    console.log('=====================================================');
    console.log(`Base URL: ${BASE_URL}`);
    console.log(`Browser Executable: ${BROWSER_PATH}\n`);

    const auditResults = {
        timestamp: new Date().toISOString(),
        robots: {},
        sitemap: {},
        seo: [],
        mobile: [],
        consoleErrors: [],
        apiHealth: [],
        securityHeaders: {}
    };

    // 1. Robots.txt Audit
    console.log('--- 1. AUDITING ROBOTS.TXT ---');
    try {
        const res = await fetch(`${BASE_URL}/robots.txt`);
        const text = await res.text();
        auditResults.robots = {
            status: res.status,
            contentType: res.headers.get('content-type'),
            hasSitemap: text.includes('sitemap.xml'),
            hasDisallow: text.includes('Disallow:'),
            content: text
        };
        console.log(`Status: ${res.status}, Sitemap referenced: ${auditResults.robots.hasSitemap}`);
    } catch (err) {
        console.error('Robots.txt check failed:', err.message);
        auditResults.robots = { error: err.message };
    }

    // 2. Sitemap.xml Audit
    console.log('\n--- 2. AUDITING SITEMAP.XML ---');
    try {
        const res = await fetch(`${BASE_URL}/sitemap.xml`);
        const text = await res.text();
        const urls = (text.match(/<loc>(.*?)<\/loc>/g) || []).map(u => u.replace(/<\/?loc>/g, ''));
        auditResults.sitemap = {
            status: res.status,
            contentType: res.headers.get('content-type'),
            totalUrls: urls.length,
            sampleUrls: urls.slice(0, 5)
        };
        console.log(`Status: ${res.status}, Total URLs in sitemap: ${urls.length}`);
    } catch (err) {
        console.error('Sitemap check failed:', err.message);
        auditResults.sitemap = { error: err.message };
    }

    // 3. Cheerio-based Static HTML SEO Audit
    console.log('\n--- 3. AUDITING HTML SEO & METADATA ---');
    for (const route of TEST_ROUTES) {
        const url = `${BASE_URL}${route}`;
        try {
            const start = Date.now();
            const res = await fetch(url);
            const loadTimeMs = Date.now() - start;
            const html = await res.text();
            const $ = cheerio.load(html);

            const title = $('title').first().text().trim();
            const description = $('meta[name="description"]').attr('content') || '';
            const canonical = $('link[rel="canonical"]').attr('href') || '';
            const ogTitle = $('meta[property="og:title"]').attr('content') || '';
            const ogDesc = $('meta[property="og:description"]').attr('content') || '';
            const ogImage = $('meta[property="og:image"]').attr('content') || '';
            const ogUrl = $('meta[property="og:url"]').attr('content') || '';
            const twitterCard = $('meta[name="twitter:card"]').attr('content') || '';
            const viewport = $('meta[name="viewport"]').attr('content') || '';

            const h1s = $('h1').map((_, el) => $(el).text().replace(/\s+/g, ' ').trim()).get();
            const h2s = $('h2').length;
            const h3s = $('h3').length;

            const images = $('img');
            let missingAlt = 0;
            let emptyAlt = 0;
            images.each((_, el) => {
                const alt = $(el).attr('alt');
                if (alt === undefined) missingAlt++;
                else if (alt.trim() === '') emptyAlt++;
            });

            // JSON-LD schemas
            const jsonLdScripts = $('script[type="application/ld+json"]');
            const schemas = [];
            jsonLdScripts.each((_, el) => {
                try {
                    const parsed = JSON.parse($(el).html());
                    const types = Array.isArray(parsed) ? parsed.map(p => p['@type']) : [parsed['@type']];
                    schemas.push(...types);
                } catch (e) {
                    schemas.push('INVALID_JSON');
                }
            });

            const pageSeo = {
                route,
                status: res.status,
                loadTimeMs,
                title: { text: title, length: title.length, ok: title.length >= 25 && title.length <= 70 },
                description: { text: description, length: description.length, ok: description.length >= 50 && description.length <= 165 },
                canonical: { href: canonical, ok: !!canonical },
                viewport: { content: viewport, ok: !!viewport && viewport.includes('width=device-width') },
                openGraph: { ogTitle: !!ogTitle, ogDesc: !!ogDesc, ogImage: !!ogImage, ogUrl: !!ogUrl },
                twitter: { twitterCard: !!twitterCard },
                headings: { h1Count: h1s.length, h1s, h2Count: h2s, h3Count: h3s, ok: h1s.length === 1 },
                images: { total: images.length, missingAlt, emptyAlt },
                schemas
            };

            auditResults.seo.push(pageSeo);

            const statusSymbol = (pageSeo.headings.ok && pageSeo.title.ok && pageSeo.description.ok) ? '✓' : '⚠';
            console.log(`[${statusSymbol}] ${route} -> H1: ${h1s.length}, Title: ${title.length}c, Desc: ${description.length}c, Img: ${images.length} (missAlt: ${missingAlt}), Schemas: [${schemas.join(', ')}]`);
        } catch (err) {
            console.error(`Error auditing ${route}:`, err.message);
            auditResults.seo.push({ route, error: err.message });
        }
    }

    // 4. Puppeteer Mobile Viewport & Responsiveness Audit
    console.log('\n--- 4. AUDITING MOBILE VIEWPORTS WITH HEADLESS BROWSER ---');
    let browser;
    try {
        browser = await puppeteer.launch({
            executablePath: BROWSER_PATH,
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
        });

        // Key high-traffic templates to test for mobile responsiveness
        const MOBILE_TEST_ROUTES = [
            '/',
            '/about',
            '/services',
            '/services/ai-allied-services',
            '/industries/banking-financial-services',
            '/global-capability-center',
            '/career',
            '/career/JPC-1699',
            '/contact-us',
            '/blogs',
            '/tools/resume-analyzer'
        ];

        for (const vp of MOBILE_VIEWPORTS) {
            console.log(`\nTesting Viewport: ${vp.name} (${vp.width}x${vp.height})`);
            for (const route of MOBILE_TEST_ROUTES) {
                const page = await browser.newPage();
                await page.setViewport({ width: vp.width, height: vp.height, isMobile: true, hasTouch: true });

                const pageErrors = [];
                page.on('console', msg => {
                    if (msg.type() === 'error') pageErrors.push(`[Console] ${msg.text()}`);
                });
                page.on('pageerror', err => {
                    pageErrors.push(`[Runtime] ${err.message}`);
                });

                try {
                    await page.goto(`${BASE_URL}${route}`, { waitUntil: 'domcontentloaded', timeout: 25000 });
                    // Give dynamic components / sliders a brief moment to settle
                    await new Promise(r => setTimeout(r, 1200));

                    // Evaluate mobile metrics & horizontal overflow
                    const mobileMetrics = await page.evaluate((vpWidth) => {
                        const docEl = document.documentElement;
                        const body = document.body;
                        const scrollW = Math.max(docEl.scrollWidth, body.scrollWidth);
                        const clientW = window.innerWidth;
                        const hasOverflow = scrollW > clientW + 2; // small threshold

                        // Find offending elements causing horizontal scroll
                        const offendingElements = [];
                        if (hasOverflow) {
                            const allElements = document.querySelectorAll('*');
                            for (let el of allElements) {
                                const rect = el.getBoundingClientRect();
                                if (rect.right > clientW + 2) {
                                    const classNames = typeof el.className === 'string' ? el.className.trim() : '';
                                    offendingElements.push({
                                        tag: el.tagName.toLowerCase(),
                                        id: el.id || '',
                                        classes: classNames.slice(0, 80),
                                        right: Math.round(rect.right),
                                        width: Math.round(rect.width)
                                    });
                                    if (offendingElements.length >= 5) break;
                                }
                            }
                        }

                        // Check mobile hamburger button
                        const hamburgerSelectors = [
                            '.tj-offcanvas-btn',
                            '.hamburger',
                            'button[aria-label*="menu" i]',
                            'button[aria-label*="nav" i]',
                            '.mobile-menu-toggle',
                            '.navbar-toggler',
                            '.mean-bar .meanmenu-reveal'
                        ];
                        let foundHamburger = null;
                        for (let sel of hamburgerSelectors) {
                            const btn = document.querySelector(sel);
                            if (btn && btn.offsetParent !== null) {
                                foundHamburger = sel;
                                break;
                            }
                        }

                        // Check touch targets under 32px
                        let smallTouchTargets = 0;
                        const interactiveEls = document.querySelectorAll('a, button, input[type="button"], input[type="submit"]');
                        interactiveEls.forEach(el => {
                            const r = el.getBoundingClientRect();
                            if (r.width > 0 && r.height > 0) {
                                if (r.width < 32 || r.height < 32) {
                                    smallTouchTargets++;
                                }
                            }
                        });

                        return {
                            scrollW,
                            clientW,
                            hasOverflow,
                            offendingElements,
                            foundHamburger,
                            smallTouchTargets,
                            totalInteractive: interactiveEls.length
                        };
                    }, vp.width);

                    auditResults.mobile.push({
                        viewport: vp.name,
                        width: vp.width,
                        route,
                        metrics: mobileMetrics,
                        errors: pageErrors
                    });

                    const overflowStatus = mobileMetrics.hasOverflow ? `❌ OVERFLOW (${mobileMetrics.scrollW}px > ${mobileMetrics.clientW}px)` : '✓ No overflow';
                    console.log(`  ${route.padEnd(35)} -> ${overflowStatus} | Hamburger: ${mobileMetrics.foundHamburger ? 'Found' : 'None'} | Small Targets: ${mobileMetrics.smallTouchTargets}/${mobileMetrics.totalInteractive}`);
                    if (mobileMetrics.hasOverflow && mobileMetrics.offendingElements.length > 0) {
                        console.log(`     Offending:`, JSON.stringify(mobileMetrics.offendingElements[0]));
                    }
                } catch (e) {
                    console.error(`  Error testing mobile ${route} on ${vp.name}:`, e.message);
                } finally {
                    await page.close();
                }
            }
        }
    } catch (browserErr) {
        console.error('Puppeteer failure:', browserErr);
    } finally {
        if (browser) await browser.close();
    }

    // 5. API Health & Security Headers
    console.log('\n--- 5. AUDITING APIS & SECURITY HEADERS ---');
    const apiRoutes = [
        '/api/career',
        '/api/categories',
        '/api/posts',
        '/api/tools',
        '/api/chat',
        '/api/validate-email'
    ];

    for (const api of apiRoutes) {
        try {
            const res = await fetch(`${BASE_URL}${api}`);
            const headers = {};
            res.headers.forEach((v, k) => headers[k] = v);
            auditResults.apiHealth.push({
                endpoint: api,
                status: res.status,
                contentType: res.headers.get('content-type')
            });
            console.log(`API ${api.padEnd(25)} -> Status: ${res.status}`);
        } catch (e) {
            auditResults.apiHealth.push({ endpoint: api, error: e.message });
        }
    }

    // Check Root Security Headers
    try {
        const rootRes = await fetch(`${BASE_URL}/`);
        auditResults.securityHeaders = {
            'x-frame-options': rootRes.headers.get('x-frame-options'),
            'x-content-type-options': rootRes.headers.get('x-content-type-options'),
            'strict-transport-security': rootRes.headers.get('strict-transport-security'),
            'referrer-policy': rootRes.headers.get('referrer-policy'),
            'content-security-policy': rootRes.headers.get('content-security-policy'),
            'permissions-policy': rootRes.headers.get('permissions-policy')
        };
        console.log('\nSecurity Headers:', JSON.stringify(auditResults.securityHeaders, null, 2));
    } catch (e) {}

    fs.writeFileSync(path.join(__dirname, 'e2e_audit_report.json'), JSON.stringify(auditResults, null, 2));
    console.log('\n=====================================================');
    console.log('Audit completed! Full report saved to scratch/e2e_audit_report.json');
    console.log('=====================================================');
}

runAudit().catch(console.error);
