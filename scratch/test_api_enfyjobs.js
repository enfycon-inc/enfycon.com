async function testApiEnfyJobs() {
  const base = 'https://api.enfyjobs.com';
  const clientId = 'e1b5f6a2-6ed3-4248-bfaa-79cc31708c21';
  const clientSecret = 'OnrQ4u59lGV5Gu1HGokBHU3cqURm6hY7NSX7XFvItUI';

  const testEndpoints = [
    '/api/public-jobs/keys',
    '/api/jobs',
    '/api/jobs/public',
    '/api/developer/clients',
    '/api/auth/token',
    '/api/auth/developer-login'
  ];

  for (const ep of testEndpoints) {
    try {
      const res = await fetch(`${base}${ep}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-domain': 'enfycon',
          'x-client-id': clientId,
          'x-client-secret': clientSecret,
          'Authorization': `Bearer ${clientSecret}`
        },
        body: JSON.stringify({
          clientId,
          clientSecret,
          client_id: clientId,
          client_secret: clientSecret,
          grant_type: 'client_credentials'
        })
      });
      console.log(`POST ${ep} -> ${res.status}`);
      const text = await res.text();
      console.log(`Response:`, text.slice(0, 300));
    } catch(err) {
      console.log(`Error ${ep}:`, err.message);
    }
  }

  // Also test GET /api/jobs with x-tenant-domain: enfycon
  try {
    const getRes = await fetch(`${base}/api/jobs`, {
      headers: {
        'x-tenant-domain': 'enfycon',
        'x-client-id': clientId,
        'x-client-secret': clientSecret,
        'Authorization': `Bearer ${clientSecret}`
      }
    });
    console.log(`GET /api/jobs -> ${getRes.status}`);
    const text = await getRes.text();
    console.log(`GET Response:`, text.slice(0, 300));
  } catch(e) {
    console.log(`GET /api/jobs error:`, e.message);
  }
}

testApiEnfyJobs().catch(console.error);
