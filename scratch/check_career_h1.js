const cheerio = require('cheerio');

async function testCareer() {
    const res = await fetch('http://localhost:3000/career/JPC-1699');
    const html = await res.text();
    const $ = cheerio.load(html);
    const title = $('title').first().text().trim();
    const description = $('meta[name="description"]').attr('content') || '';
    const h1s = $('h1').map((_, el) => $(el).text().replace(/\s+/g, ' ').trim()).get();
    const h2s = $('h2').map((_, el) => $(el).text().replace(/\s+/g, ' ').trim()).get();
    
    console.log('Career /career/JPC-1699:');
    console.log('Status:', res.status);
    console.log('Title:', title);
    console.log('Description:', description);
    console.log('H1 count:', h1s.length, 'H1 list:', h1s);
    console.log('H2 count:', h2s.length, 'H2 list:', h2s);
}

testCareer().catch(console.error);
