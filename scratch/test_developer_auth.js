async function testTenantDeveloperAuth() {
  const base = 'https://enfycon.enfyjobs.com';
  const clientId = 'e1b5f6a2-6ed3-4248-bfaa-79cc31708c21';
  const clientSecret = 'OnrQ4u59lGV5Gu1HGokBHU3cqURm6hY7NSX7XFvItUI';

  const endpoints = [
    '/api/auth/developer-login',
    '/api/auth/token',
    '/api/developer/token',
    '/api/public-jobs/keys'
  ];

  for (const ep of endpoints) {
    try {
      // 1. JSON POST
      const res = await fetch(`${base}${ep}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret,
          clientId: clientId,
          clientSecret: clientSecret,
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
}

testTenantDeveloperAuth().catch(console.error);
