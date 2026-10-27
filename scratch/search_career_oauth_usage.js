async function searchCareerOauthRoutes() {
  const url = 'https://enfycon.enfyjobs.com/_next/static/chunks/a40fb94c0dda4c0e.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148';
  const res = await fetch(url);
  const text = await res.text();

  // Search for "client_secret" or "CLIENT_ID" or "public-jobs"
  const matches = text.match(/[a-zA-Z0-9_\-\/]*token[a-zA-Z0-9_\-\/]*/gi) || [];
  console.log('Token occurrences:', Array.from(new Set(matches)).slice(0, 30));

  // Search for how public API keys or career OAuth clients are used by external applications
  const apiKeyIdx = text.indexOf('publicJobsApiKeys');
  console.log('Context around publicJobsApiKeys:');
  console.log(text.slice(Math.max(0, apiKeyIdx - 200), Math.min(text.length, apiKeyIdx + 400)));
}

searchCareerOauthRoutes().catch(console.error);
