const cheerio = require('cheerio');

async function main() {
    const baseUrl = 'http://localhost:3000';
    const res = await fetch(baseUrl);
    const html = await res.text();
    const $ = cheerio.load(html);
    
    console.log('--- ALL H1 TAGS ON LOCAL SITE ---');
    $('h1').each((i, el) => {
        console.log(`H1 ${i}:`, $(el).html());
        console.log(`Classes:`, $(el).attr('class'));
        console.log(`Styles:`, $(el).attr('style'));
    });
}

main().catch(console.error);
