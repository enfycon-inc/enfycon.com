const cheerio = require('cheerio');

const BASE_URL = 'http://localhost:3000';

const ROUTES_TO_VERIFY = [
    '/about',
    '/services',
    '/products',
    '/global-capability-center',
    '/career',
    '/career/JPC-1699',
    '/our-culture',
    '/philosophy',
    '/privacy-policy',
    '/cookie-policy',
    '/site-map',
    '/tools/resume-analyzer',
    '/blogs'
];

async function verifyFixes() {
    console.log('=====================================================');
    console.log('       VERIFYING SEO, H1 & METADATA FIXES            ');
    console.log('=====================================================\n');

    let allPassed = true;

    for (const route of ROUTES_TO_VERIFY) {
        try {
            const res = await fetch(`${BASE_URL}${route}`);
            const html = await res.text();
            const $ = cheerio.load(html);

            const title = $('title').first().text().trim();
            const description = $('meta[name="description"]').attr('content') || '';
            const h1s = $('h1').map((_, el) => $(el).text().replace(/\s+/g, ' ').trim()).get();
            const jsonLdCount = $('script[type="application/ld+json"]').length;

            const titleOk = title.length >= 35 && title.length <= 70;
            const descOk = description.length >= 60 && description.length <= 170;
            const h1Ok = h1s.length === 1;

            const isPassed = titleOk && descOk && h1Ok;
            if (!isPassed) allPassed = false;

            const symbol = isPassed ? '✅' : '⚠️';
            console.log(`${symbol} [${route}]`);
            console.log(`   Title (${title.length}c, ${titleOk ? 'OK' : 'CHECK'}): "${title}"`);
            console.log(`   Desc  (${description.length}c, ${descOk ? 'OK' : 'CHECK'}): "${description.slice(0, 90)}..."`);
            console.log(`   H1    (${h1s.length}, ${h1Ok ? 'OK' : 'CHECK'}): [${h1s.join(' | ')}]`);
            console.log(`   JSON-LD Schemas: ${jsonLdCount}`);
            console.log('');
        } catch (err) {
            console.error(`Error verifying ${route}:`, err.message);
            allPassed = false;
        }
    }

    console.log('=====================================================');
    console.log(`Verification Complete! All Passed: ${allPassed}`);
    console.log('=====================================================');
}

verifyFixes().catch(console.error);
