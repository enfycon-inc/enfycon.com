async function inspectFunctionI() {
  const url = 'https://enfycon.enfyjobs.com/_next/static/chunks/a40fb94c0dda4c0e.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148';
  const res = await fetch(url);
  const text = await res.text();

  const idx = text.indexOf('async function I(');
  if (idx !== -1) {
    console.log('Function I:');
    console.log(text.slice(idx, idx + 1200));
  }
}

inspectFunctionI().catch(console.error);
