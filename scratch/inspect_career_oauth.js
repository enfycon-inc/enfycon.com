async function inspectCareerOauth() {
  const url = 'https://enfycon.enfyjobs.com/_next/static/chunks/a40fb94c0dda4c0e.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148';
  const res = await fetch(url);
  const text = await res.text();

  // Search for careerOauthClients in the bundle
  const idx = text.indexOf('careerOauthClients');
  if (idx !== -1) {
    console.log('careerOauthClients definition:');
    console.log(text.slice(Math.max(0, idx - 400), Math.min(text.length, idx + 800)));
  }

  // Search for public jobs fetching or public-jobs API endpoints
  const matches = text.match(/(\/[a-zA-Z0-9_\-\/]*jobs[a-zA-Z0-9_\-\/]*)/gi) || [];
  console.log('Job endpoints:', Array.from(new Set(matches)));
}

inspectCareerOauth().catch(console.error);
