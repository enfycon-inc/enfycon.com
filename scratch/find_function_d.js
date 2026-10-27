async function findFunctionD() {
  const url = 'https://enfycon.enfyjobs.com/_next/static/chunks/a40fb94c0dda4c0e.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148';
  const res = await fetch(url);
  const text = await res.text();

  // Search for "function d()"
  const matches = [...text.matchAll(/function d\(\)\s*\{([^}]+)\}/g)];
  matches.forEach((m, idx) => {
    console.log(`Function d #${idx}:`, m[0]);
  });
}

findFunctionD().catch(console.error);
