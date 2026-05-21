const fs = require('fs');

async function main() {
    const baseUrl = 'http://localhost:3000';
    const res = await fetch(baseUrl);
    const html = await res.text();
    
    // Find all stylesheet hrefs
    const regex = /<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g;
    let match;
    const stylesheets = [];
    while ((match = regex.exec(html)) !== null) {
        stylesheets.push(match[1]);
    }
    
    console.log('Stylesheets:', stylesheets);
    
    for (const href of stylesheets) {
        const url = href.startsWith('http') ? href : `${baseUrl}${href}`;
        console.log(`\nFetching ${url}...`);
        const cssRes = await fetch(url);
        const css = await cssRes.text();
        
        // Find occurrences of explore-more-trigger
        let pos = 0;
        while (true) {
            const index = css.indexOf('explore-more-trigger', pos);
            if (index === -1) break;
            
            // Print around the match
            const start = Math.max(0, index - 200);
            const end = Math.min(css.length, index + 300);
            console.log(`--- MATCH AT INDEX ${index} ---`);
            console.log(css.substring(start, end));
            
            pos = index + 1;
        }
    }
}

main().catch(console.error);
