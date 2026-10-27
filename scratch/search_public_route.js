async function searchPublicJobsRoute() {
  const url = 'https://enfycon.enfyjobs.com/_next/static/chunks/a40fb94c0dda4c0e.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148';
  const res = await fetch(url);
  const text = await res.text();

  // Search where /api/public-jobs/keys is defined or called
  const idx = text.indexOf('/api/public-jobs');
  console.log('Snippet around /api/public-jobs:');
  console.log(text.slice(Math.max(0, idx - 300), Math.min(text.length, idx + 500)));

  // Search for "public-jobs" or "careerOauthClients"
  const idx2 = text.indexOf('careerOauthClients');
  console.log('Snippet around careerOauthClients:');
  console.log(text.slice(Math.max(0, idx2 - 100), Math.min(text.length, idx2 + 400)));
}

searchPublicJobsRoute().catch(console.error);
