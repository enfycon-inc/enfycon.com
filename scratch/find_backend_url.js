async function findBackendUrl() {
  const url = 'https://enfycon.enfyjobs.com/_next/static/chunks/a40fb94c0dda4c0e.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148';
  const res = await fetch(url);
  const text = await res.text();

  // Search for function d() or backend url definition right before function I
  const idx = text.indexOf('async function I(');
  console.log('Snippet before function I:');
  console.log(text.slice(Math.max(0, idx - 800), idx));
}

findBackendUrl().catch(console.error);
