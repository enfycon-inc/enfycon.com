async function findOauthRoute() {
  const url = 'https://enfycon.enfyjobs.com/_next/static/chunks/a40fb94c0dda4c0e.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148';
  const res = await fetch(url);
  const text = await res.text();

  // Search for oauth in the bundle
  const matches = text.match(/\/api\/[a-zA-Z0-9_\-\/]*oauth[a-zA-Z0-9_\-\/]*/gi) || [];
  console.log('OAuth endpoints found in bundle:', Array.from(new Set(matches)));

  // Search for public-jobs in the bundle
  const matches2 = text.match(/\/api\/[a-zA-Z0-9_\-\/]*public[a-zA-Z0-9_\-\/]*/gi) || [];
  console.log('Public endpoints found in bundle:', Array.from(new Set(matches2)));

  // Look for career portal endpoint
  const matches3 = text.match(/\/api\/[a-zA-Z0-9_\-\/]*career[a-zA-Z0-9_\-\/]*/gi) || [];
  console.log('Career endpoints found in bundle:', Array.from(new Set(matches3)));
}

findOauthRoute().catch(console.error);
