async function searchDeveloperClients() {
  const url = 'https://enfycon.enfyjobs.com/_next/static/chunks/a40fb94c0dda4c0e.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148';
  const res = await fetch(url);
  const text = await res.text();

  // Search where /api/developer/clients is mentioned or used across the file
  const idx = text.indexOf('/api/developer/clients');
  console.log('Context around /api/developer/clients:');
  console.log(text.slice(Math.max(0, idx - 500), Math.min(text.length, idx + 1000)));
}

searchDeveloperClients().catch(console.error);
