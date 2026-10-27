async function inspectOtherChunks() {
  const chunks = [
    '/_next/static/chunks/ff1a16fafef87110.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148',
    '/_next/static/chunks/5ad8b1aa74c8c6c5.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148',
    '/_next/static/chunks/079643ba8efb3d80.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148',
    '/_next/static/chunks/da06904fb01db99b.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148'
  ];

  for (const c of chunks) {
    const res = await fetch(`https://enfycon.enfyjobs.com${c}`);
    const text = await res.text();
    // Search for public-jobs or career or /api/
    const matches = text.match(/\/api\/[a-zA-Z0-9_\-\/]+/g) || [];
    const unique = Array.from(new Set(matches));
    const interesting = unique.filter(u => u.includes('job') || u.includes('career') || u.includes('public') || u.includes('client'));
    if (interesting.length > 0) {
      console.log(`Chunk ${c}:`, interesting);
    }
  }
}

inspectOtherChunks().catch(console.error);
