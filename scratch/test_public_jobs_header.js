async function testPublicJobsEndpoint() {
  const base = 'https://api.enfyjobs.com';
  const apiKey = 'OnrQ4u59lGV5Gu1HGokBHU3cqURm6hY7NSX7XFvItUI'; // or clientId
  const clientId = 'e1b5f6a2-6ed3-4248-bfaa-79cc31708c21';

  const testVariants = [
    { name: 'X-API-Key header', headers: { 'x-api-key': apiKey, 'x-tenant-domain': 'enfycon' } },
    { name: 'X-API-Key with clientId', headers: { 'x-api-key': clientId, 'x-tenant-domain': 'enfycon' } },
    { name: 'X-Public-Job-Key', headers: { 'x-public-job-key': apiKey, 'x-tenant-domain': 'enfycon' } },
    { name: 'Authorization Bearer apiKey', headers: { 'authorization': `Bearer ${apiKey}`, 'x-tenant-domain': 'enfycon' } },
    { name: 'Header client-id & secret', headers: { 'x-client-id': clientId, 'x-client-secret': apiKey, 'x-tenant-domain': 'enfycon' } }
  ];

  const endpoints = [
    '/api/public/jobs',
    '/api/public-jobs',
    '/api/jobs/public',
    '/api/jobs'
  ];

  for (const ep of endpoints) {
    for (const v of testVariants) {
      try {
        const res = await fetch(`${base}${ep}`, { headers: v.headers });
        console.log(`${ep} with [${v.name}] -> status: ${res.status}`);
        if (res.status === 200) {
          const text = await res.text();
          console.log(`FOUND WORKING AUTH! Response:`, text.slice(0, 500));
          return;
        }
      } catch(err) {
        // ignore
      }
    }
  }
}

testPublicJobsEndpoint().catch(console.error);
