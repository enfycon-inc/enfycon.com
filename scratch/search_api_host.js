async function searchTenantSubdomain() {
  const chunks = [
    '/_next/static/chunks/a40fb94c0dda4c0e.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148'
  ];
  for (const c of chunks) {
    const res = await fetch(`https://enfyjobs.com${c}`);
    const text = await res.text();
    // Look for baseUrl or host or api prefix
    const matches = text.match(/(https?:\/\/[a-zA-Z0-9_\-\.]+api[a-zA-Z0-9_\-\.\/]+|NEXT_PUBLIC_[A-Z_]+)/g) || [];
    console.log('Matches:', Array.from(new Set(matches)).slice(0, 20));
  }
}
searchTenantSubdomain().catch(console.error);
