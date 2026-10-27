async function testEnfyJobsAuth() {
  const clientId = 'e1b5f6a2-6ed3-4248-bfaa-79cc31708c21';
  const clientSecret = 'OnrQ4u59lGV5Gu1HGokBHU3cqURm6hY7NSX7XFvItUI';

  const potentialEndpoints = [
    'https://enfyjobs.com/api/v1/auth/token',
    'https://enfyjobs.com/api/auth/token',
    'https://enfyjobs.com/api/token',
    'https://enfyjobs.com/oauth/token',
    'https://enfyjobs.com/api/v1/jobs',
    'https://enfyjobs.com/api/public/jobs',
    'https://enfyjobs.com/api/jobs/public',
    'https://enfyjobs.com/api/career/jobs',
    'https://enfyjobs.com/api/v1/job-postings'
  ];

  for (const url of potentialEndpoints) {
    try {
      // Test GET
      const getRes = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${clientSecret}`,
          'X-Client-Id': clientId,
          'Content-Type': 'application/json'
        }
      });
      console.log(`GET ${url} -> ${getRes.status}`);

      // Test POST with client credentials
      const postRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret,
          grant_type: 'client_credentials'
        })
      });
      console.log(`POST ${url} -> ${postRes.status}`);
      if (postRes.status !== 404) {
        const text = await postRes.text();
        console.log(`Response:`, text.slice(0, 300));
      }
    } catch(err) {
      console.log(`Error ${url}:`, err.message);
    }
  }
}

testEnfyJobsAuth().catch(console.error);
