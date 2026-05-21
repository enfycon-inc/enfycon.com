const cheerio = require('cheerio');

async function main() {
    const baseUrl = 'https://enfycon.com';
    const res = await fetch(baseUrl);
    const html = await res.text();
    const $ = cheerio.load(html);
    
    console.log('--- ALL H1 TAGS ON LIVE SITE ---');
    $('h1').each((i, el) => {
        console.log(`H1 ${i}:`, $(el).html());
        console.log(`Classes:`, $(el).attr('class'));
        console.log(`Styles:`, $(el).attr('style'));
    });
}

main().catch(console.error);
