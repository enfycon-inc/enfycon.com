const http = require('http');

async function checkUrl(path) {
  return new Promise((resolve) => {
    http.get('http://localhost:3000' + path, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const titleMatch = data.match(/<title[^>]*>([^<]+)<\/title>/i);
        const metaDescMatch = data.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
        const canonicalMatch = data.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
        const h1s = [...data.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
        resolve({
          path,
          statusCode: res.statusCode,
          redirectLocation: res.headers.location || null,
          title: titleMatch ? titleMatch[1].trim() : 'None',
          canonical: canonicalMatch ? canonicalMatch[1].trim() : 'None',
          h1Count: h1s.length,
          h1: h1s[0] || 'None'
        });
      });
    }).on('error', err => resolve({ path, error: err.message }));
  });
}

(async () => {
  const routes = [
    '/',
    '/about',
    '/services',
    '/blogs',
    '/products',
    '/industries',
    '/global-capability-center',
    '/contact-us',
    '/philosophy',
    '/our-culture',
    '/publications',
    '/privacy-policy',
    '/cookie-policy',
    '/code-of-ethics',
    '/media-kit',
    '/career',
    '/services/digital-engineering/resource-augmentation',
    '/services/digital-engineering/us-it-staffing'
  ];

  console.log('| Route | Status | Canonical URL | H1 Heading | Correct Canonical? |');
  console.log('| :--- | :---: | :--- | :--- | :---: |');

  for (const r of routes) {
    const res = await checkUrl(r);
    if (res.statusCode === 308 || res.statusCode === 301) {
      console.log(`| ${res.path} | ${res.statusCode} (Redirect) | ➡️ ${res.redirectLocation} | N/A | ✅ YES |`);
    } else {
      const siteUrl = 'https://www.enfycon.com';
      const expectedCanonical = r === '/' ? siteUrl : `${siteUrl}${r}`;
      const isCorrect = res.canonical === expectedCanonical;
      console.log(`| ${res.path} | ${res.statusCode} | ${res.canonical} | ${res.h1.substring(0, 30)} | ${isCorrect ? '✅ YES' : '❌ NO'} |`);
    }
  }
})();
